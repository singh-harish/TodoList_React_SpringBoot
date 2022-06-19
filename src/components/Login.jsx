import { Component } from "react";
import { useNavigate } from 'react-router-dom'

// functional component made to intialize navigate object 
// which can only be initialized from a functional component 
// and not a class component.
function WithNavigate(props){
    let navigate= useNavigate();
    return <Login {...props} navigate= {navigate}/>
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
            <div>
                {this.state.success && <div>Success</div>}  
                {/* <ShowMessage success={this.state.success}/> */}
                UserName: <input type="text" name="username" value={this.state.username} onChange={this.handleChange}></input>
                Password: <input type="password" name="password" value={this.state.password} onChange={this.handleChange}></input>
                <button onClick={this.loginClicked}>Login</button>
            </div>
        )
    }

    loginClicked() {
        if(this.state.username==='qwe' && this.state.password==='qwe'){
            // here we use navigate method to redirect to next page
            this.props.navigate(`/welcome/${this.state.username}`);

            // will also work with new tab opened
            // window.open('/welcome')
            this.setState({
                success: true
            })
        }
        else{
            console.log('Failed')
            this.setState({
                success: false
            })
        }
    }

    handleChange(event) {
        console.log(this.state)
        this.setState( {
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