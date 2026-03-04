import {Switch, Route, Redirect} from 'react-router-dom'
import Login from './Components/Login'

import Jobs from './Components/Jobs'
import ProtectedRoute from './Components/ProtectedRoute'
import NotFound from './Components/NotFound'
import WhyChooseUs from './Components/WhyChooseUs'
import BecomeAcca from './Components/BecomeAcca'

import './App.css'

const App = () => (
    <>
        <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Jobs} />
            <ProtectedRoute exact path="/jobs" component={Jobs} />
            <ProtectedRoute exact path="/why-choose-us" component={WhyChooseUs} />
            <ProtectedRoute exact path="/become-acca" component={BecomeAcca} />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
        </Switch>
    </>
)

export default App
