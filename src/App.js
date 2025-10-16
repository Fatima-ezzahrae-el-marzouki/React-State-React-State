import React, { Component } from "react";
import Profile from "./Profile";
import "./App.css";

class App extends Component {
  state = {
    person: {
      fullName: "Cristiano Ronaldo",
      bio: "Professional football player from Portugal. Known for his determination and goal-scoring ability.",
      imgSrc: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg",
      profession: "Football Player",
    },
    shows: false,
    mountedTime: 0,
  };

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
  const { person, shows, mountedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>🧑‍💻 React Class Component Checkpoint</h1>

        <p>⏱ Time since mounted: {mountedTime} seconds</p>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* ✅ Use the Profile component here */}
  {shows && <Profile {...person} />}
      </div>
    );
  }
}

export default App;
