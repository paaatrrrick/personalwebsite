import { Route, Switch } from "react-router-dom";
import Home from './Home';
import Blog from './components/Blog';
import ViewBlog from './components/ViewBlog';
import Haus from "./components/Haus";
import Timeline from "./components/Timeline";
import Uses from "./components/Uses";
import Now from "./components/Now";
import ReadingList from "./components/ReadingList";
import Talks from "./components/Talks";
import Colophon from "./components/Colophon";
import Bookmarks from "./components/Bookmarks";
import NotFound from "./components/NotFound";
import Faq from "./components/Faq";
import Projects from "./components/Projects";
import Advisory from "./components/Advisory";
import Guestbook from "./components/Guestbook";
import GuestbookModeration from "./components/GuestbookModeration";
function App() {
  return (
    <div className="App">
      <Switch>
        <Route exact path='/' component={Home} />
        <Route exact path='/blog' component={Blog} />
        <Route exact path='/timeline' component={Timeline} />
        <Route exact path='/uses' component={Uses} />
        <Route exact path='/now' component={Now} />
        <Route exact path='/reading-list' component={ReadingList} />
        <Route exact path='/talks' component={Talks} />
        <Route exact path='/colophon' component={Colophon} />
        <Route exact path='/bookmarks' component={Bookmarks} />
        <Route exact path='/magic-the-gathering' component={Haus} />
        <Route exact path='/blog/:id' render={routeProps => <ViewBlog {...routeProps} />} />
        <Route exact path='/faq' component={Faq} />
        <Route exact path='/projects' component={Projects} />
        <Route exact path='/advisory' component={Advisory} />
        <Route exact path='/guestbook' component={Guestbook} />
        <Route exact path='/guestbook/moderation' component={GuestbookModeration} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

export default App;
