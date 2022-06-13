import { Component } from "react";

class Login extends Component {
    render() {
        return (
            <div>
                UserName: <input type="text" name="username"></input>
                Password: <input type="password" name="password"></input>
                <button>Login</button>
            </div>
        )
    }
}

export default Login;