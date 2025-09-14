"""
Free web scraper without API dependencies
"""
import requests
from bs4 import BeautifulSoup
import time
from typing import List, Dict, Optional
from urllib.parse import urljoin, urlparse
from datetime import datetime
from database import get_db_session, SearchResult
from logger import setup_logger

logger = setup_logger(__name__)

class FreeWebScraper:
    """Free web scraper using direct HTTP requests"""
    
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        
        # Free news sources
        self.news_sources = [
            "https://rss.cnn.com/rss/edition.rss",
            "https://feeds.bbci.co.uk/news/technology/rss.xml",
            "https://techcrunch.com/feed/",
            "https://www.reddit.com/r/artificial/.rss"
        ]
    
    def scrape_rss_feed(self, url: str) -> List[Dict[str, str]]:
        """Scrape RSS feed for articles"""
        try:
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'xml')
            articles = []
            
            for item in soup.find_all('item')[:5]:  # Limit to 5 articles per feed
                title = item.find('title')
                link = item.find('link')
                description = item.find('description')
                
                if title and link:
                    articles.append({
                        'title': title.get_text().strip(),
                        'url': link.get_text().strip(),
                        'content': description.get_text().strip() if description else ''
                    })
            
            logger.info(f"Scraped {len(articles)} articles from {url}")
            return articles
            
        except Exception as e:
            logger.error(f"Error scraping RSS feed {url}: {str(e)}")
            return []
    
    def scrape_reddit_ai(self) -> List[Dict[str, str]]:
        """Scrape Reddit AI subreddit"""
        try:
            url = "https://www.reddit.com/r/artificial/hot.json?limit=10"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            articles = []
            
            for post in data['data']['children']:
                post_data = post['data']
                if post_data.get('selftext') and len(post_data['selftext']) > 50:
                    articles.append({
                        'title': post_data['title'],
                        'url': f"https://reddit.com{post_data['permalink']}",
                        'content': post_data['selftext'][:1000]
                    })
            
            logger.info(f"Scraped {len(articles)} posts from Reddit AI")
            return articles
            
        except Exception as e:
            logger.error(f"Error scraping Reddit: {str(e)}")
            return []
    
    def scrape_hacker_news(self) -> List[Dict[str, str]]:
        """Scrape Hacker News for AI-related content"""
        try:
            url = "https://hn.algolia.com/api/v1/search?query=artificial%20intelligence&tags=story&hitsPerPage=10"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            articles = []
            
            for hit in data['hits']:
                if hit.get('title') and hit.get('url'):
                    articles.append({
                        'title': hit['title'],
                        'url': hit['url'],
                        'content': hit.get('story_text', '')[:1000]
                    })
            
            logger.info(f"Scraped {len(articles)} articles from Hacker News")
            return articles
            
        except Exception as e:
            logger.error(f"Error scraping Hacker News: {str(e)}")
            return []
    
    def crawl_and_store_free(self, keywords: List[str]) -> int:
        """Free crawling without API dependencies"""
        total_stored = 0
        db = get_db_session()
        
        try:
            all_articles = []
            
            # Scrape RSS feeds
            for source in self.news_sources:
                articles = self.scrape_rss_feed(source)
                all_articles.extend(articles)
                time.sleep(1)
            
            # Scrape Reddit
            reddit_articles = self.scrape_reddit_ai()
            all_articles.extend(reddit_articles)
            
            # Scrape Hacker News
            hn_articles = self.scrape_hacker_news()
            all_articles.extend(hn_articles)
            
            # Store articles
            for article in all_articles:
                if not article.get('url') or not article.get('title'):
                    continue
                
                # Check if URL already exists
                existing = db.query(SearchResult).filter(SearchResult.url == article['url']).first()
                if existing:
                    continue
                
                # Filter by keywords
                content_lower = (article['title'] + ' ' + article['content']).lower()
                if any(keyword.lower() in content_lower for keyword in keywords):
                    search_result = SearchResult(
                        query=', '.join(keywords),
                        url=article['url'],
                        title=article['title'],
                        content=article['content'][:2000],
                        timestamp=datetime.utcnow()
                    )
                    
                    db.add(search_result)
                    total_stored += 1
                    logger.info(f"Stored article: {article['title'][:50]}...")
            
            db.commit()
            logger.info(f"Free crawling completed. Stored {total_stored} new articles.")
            return total_stored
            
        except Exception as e:
            logger.error(f"Error in free crawling: {str(e)}")
            db.rollback()
            return 0
        finally:
            db.close()