import { useState } from 'react';

const contentList = ['stripes', 'colorChange'];

function App() {
  const [content, setContent] = useState(0);
  const handleClick = () => {
    setContent((prev) => (prev + 1) % contentList.length);
  };

  return (
    <div id="content" className={`content ${contentList[content]}`}>
      <section id="header">
        <button id="next" onClick={handleClick}>
          →
        </button>
      </section>
      <section id="title">
        <h1> {'{ Karolina Savincova }'} </h1>
        <h2>Full-Stack Developer</h2>
      </section>
      <section id="footer">
        <a
          href="https://www.linkedin.com/in/karolina-savincova/"
          target="_blank"
        >
          LinkedIn
        </a>
        <a href="https://github.com/karolina-savincova" target="_blank">
          GitHub
        </a>
      </section>
    </div>
  );
}

export default App;
