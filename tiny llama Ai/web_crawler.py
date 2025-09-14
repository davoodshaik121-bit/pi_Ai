"""
Web crawler for automatic knowledge gathering
"""
import requests
from bs4 import BeautifulSoup
from googlesearch import search
from newspaper import Article
from typing import List, Dict, Optional
from datetime import datetime
import time
import config
from database import get_db_session, SearchResult
from logger import setup_logger

logger = setup_logger(__name__)

class WebCrawler:
    """Web crawler for gathering latest information"""
    
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def search_google(self, query: str, num_results: int = 10) -> List[str]:
        """Search Google and return URLs"""
        try:
            logger.info(f"Searching Google for: {query}")
            urls = []
            
            for url in search(query, num_results=num_results, stop=num_results, pause=2):
                urls.append(url)
                if len(urls) >= num_results:
                    break
            
            logger.info(f"Found {len(urls)} URLs for query: {query}")
            return urls
            
        except Exception as e:
            logger.error(f"Google search error for query '{query}': {str(e)}")
            return []
    
    def extract_article_content(self, url: str) -> Optional[Dict[str, str]]:
        """Extract article content from URL"""
        try:
            article = Article(url)
            article.download()
            article.parse()
            
            if not article.text or len(article.text) < 100:
                return None
            
            content = {
                'title': article.title or '',
                'content': article.text[:5000],  # Limit content length
                'url': url
            }
            
            logger.info(f"Extracted content from: {url}")
            return content
            
        except Exception as e:
            logger.error(f"Error extracting content from {url}: {str(e)}")
            return None
    
    def crawl_and_store(self, keywords: List[str]) -> int:
        """Crawl web for keywords and store results"""
        total_stored = 0
        db = get_db_session()
        
        try:
            for keyword in keywords:
                logger.info(f"Starting crawl for keyword: {keyword}")
                urls = self.search_google(keyword, num_results=5)
                
                for url in urls:
                    # Check if URL already exists
                    existing = db.query(SearchResult).filter(SearchResult.url == url).first()
                    if existing:
                        continue
                    
                    content_data = self.extract_article_content(url)
                    if content_data:
                        search_result = SearchResult(
                            query=keyword,
                            url=url,
                            title=content_data['title'],
                            content=content_data['content'],
                            timestamp=datetime.utcnow()
                        )
                        
                        db.add(search_result)
                        total_stored += 1
                        logger.info(f"Stored article: {content_data['title'][:50]}...")
                    
                    # Rate limiting
                    time.sleep(1)
                
                # Pause between keywords
                time.sleep(2)
            
            db.commit()
            logger.info(f"Crawling completed. Stored {total_stored} new articles.")
            return total_stored
            
        except Exception as e:
            logger.error(f"Error in crawl_and_store: {str(e)}")
            db.rollback()
            return 0
        finally:
            db.close()
    
    def get_unprocessed_articles(self) -> List[SearchResult]:
        """Get articles that haven't been processed for fine-tuning"""
        db = get_db_session()
        try:
            articles = db.query(SearchResult).filter(SearchResult.processed == False).all()
            logger.info(f"Found {len(articles)} unprocessed articles")
            return articles
        finally:
            db.close()