import { Component } from "react";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from "./Login";
import Welcome from "./Welcome";
import Error from "./Error";

class TodoApp extends Component {
    render() {
        return (
            <div>
                <Router>
                    <Routes>
                        <Route path="/" element={<Welcome/>}/>
                        <Route path="/login" element={<Login/>}/>
                        <Route path="/welcome" element={<Welcome/>}/>
                        <Route path="/error" element={<Error/>}/>
                    </Routes>
                </Router>
                {/* <h1>Hello World</h1>
                <Login/> */}
            </div>
        )
    }
}

export default TodoApp;