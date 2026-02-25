const HomePage = () => {
  useEffect(() => { document.title = 'Home'; }, []);

  return (
    <div>
      <h1>Home Page</h1>
      <ul>
        <li>hello</li>
      </ul>
    </div>
  );
};

