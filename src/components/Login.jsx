import { Component } from "react";
import { useNavigate } from 'react-router-dom'

// functional component made to intialize navigate object 
// which can only be initialized from a functional component 
// and not a class component.
function WithNavigate(props) {
    let navigate = useNavigate();
    return <Login {...props} navigate={navigate} />
}

// actual class component defintion
class Login extends Component {

    constructor(props) {
        super(props);
        this.state = {
            username: 'Enter Username',
            password: 'Enter Password',
            success: false
        }
        this.handleChange = this.handleChange.bind(this)
        this.loginClicked = this.loginClicked.bind(this)
    }

    render() {
        return (
            <div className="container my-100 mx-100">
                <form>
                    {this.state.success && <div className="alert alert-success">Success</div>}

                    <div class="form-outline mb-4">
                        <input type="text" name="username" class="form-control" value={this.state.username} onChange={this.handleChange} />
                        <label class="form-label" for="form2Example1">UserName</label>
                    </div>
                    <div class="form-outline mb-4">
                        <input type="password" name="password" class="form-control" value={this.state.password} onChange={this.handleChange} />
                        <label class="form-label" for="form2Example2">Password</label>
                    </div>

                    <button type="button" class="btn btn-primary btn-block mb-4" onClick={this.loginClicked}>Log in</button>
                </form>
            </div>
        )
    }

    loginClicked() {
        if (this.state.username === 'qwe' && this.state.password === 'qwe') {
            // will also work with new tab opened
            // window.open('/welcome')
            this.setState({
                success: true
            })
            
            // here we use navigate method to redirect to next page
            this.props.navigate(`/welcome/${this.state.username}`);
        }
        else {
            console.log('Failed')
            this.setState({
                success: false
            })
        }
    }

    handleChange(event) {
        console.log(this.state)
        this.setState({
            [event.target.name]: event.target.value
        }
        )
    }

}

// function ShowMessage(props) {
//     if(props.success){
//         return (
//             <div>Success</div>
//         )
//     }
//     else{
//         return (
//             <div>Failed</div>
//         )
//     }
// }

export default WithNavigate;