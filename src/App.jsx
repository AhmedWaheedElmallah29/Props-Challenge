import Header from "./components/Header";
import Post from "./components/Post";
import SideBar from "./components/SideBar";
import "./style.css";

function App() {
  return (
    <div>
      <Header />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div>
          <Post head="20" content="hallo">
            <h2>اكاديمه ترميز</h2>
          </Post>
          <Post head="post1" content="fjakfl" />
          <Post head="post2" content="lorem" />
        </div>
        <div>
          <SideBar />
        </div>
      </div>
    </div>
  );
}

export default App;
