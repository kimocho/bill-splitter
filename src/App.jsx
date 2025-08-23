const App = () => {
  return (
    <>
      <h1>Welcome to Bill Splitter!</h1>
      <p>Get confused when it's time to split the bill? This application will do the splitting for you.</p>
      <p>Enter every item on the receipt.</p>
      <form>
        <label>
          Name:
          <input />
        </label>
        <label>
          Cost:
          <input />
        </label><br /> <hr />
        <button>Add more Items</button>
      </form>
    </>
  )
}

export default App
