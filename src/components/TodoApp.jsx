import { Component } from "react";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from "./Login";
import Welcome from "./Welcome";
import Error from "./Error";
import TodosComponent from "./TodosComponent";
import HeaderComponent from "./HeaderComponent";
import FooterComponent from "./FooterComponent";
import LogoutComponent from "./LogoutConponent";

class TodoApp extends Component {
    render() {
        return (
            <div>
                <Router>
                    <HeaderComponent/>
                    <Routes>
                        <Route path="/" element={<Welcome/>}/>
                        <Route path="/login" element={<Login/>}/>
                        <Route path="/logout" element={<LogoutComponent/>}/>
                        <Route path="/todo" element={<TodosComponent/>}/>
                        <Route path="/welcome/:name" element={<Welcome/>}/>
                        <Route path="/error" element={<Error/>}/>
                    </Routes>
                    <FooterComponent/>
                </Router>
                {/* <h1>Hello World</h1>
                <Login/> */}
            </div>
        )
    }
}

export default TodoApp;