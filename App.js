
import './App.css';

import { useEffect, useState } from 'react';




// Your API key is: 05aaacf0b86744938e1022455be333e0

function App() {

  let searchData = "today"
  let [articles, setArticles] = useState([]);

  function readValue(value) {
    //  console.log(value)
    searchData = value;
  }
  useEffect(() => {
    getNews();

  }, [])

  function getNews() {
    fetch(`https://newsapi.org/v2/everything?q=${searchData}&apikey=05aaacf0b86744938e1022455be333e0`)
      .then((response) => response.json())
      .then((news) => {
        // console.log(news.articles)
        setArticles(news.articles)
      })
      .catch((err) => {
        console.log(err);
      })
  }



  return (
    <div className="App">
      <div className='search'>
        <input placeholder='search news' className='search-input'
          onChange={(event) => { readValue(event.target.value) }} />

        <button className='search-btn' onClick={getNews}>Search</button>

      </div>
      <div className='articles'>
        {
          articles.map((article, index) => {
            return (
              <div key={index} className="article">
                <img className='news-img' src={article.urlToImage} />
                <div className='news-detail'>
                  <h3 className='title'>{article.title}</h3>
                  <h4 className='auther'>{article.author}</h4>
                  <h4>Published At : {article.publishedAt}</h4>
                  <a href={article.url}> target="blank"
                    <button className='btn'>Read More</button>
                  </a>


                </div>






              </div>
            )
          })
        }
      </div>

    </div>
  );

}

export default App;
