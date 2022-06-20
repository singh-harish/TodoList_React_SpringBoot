import { Component } from "react";
import { Link, useParams } from "react-router-dom";

// functional component made to intialize navigate object 
// which can only be initialized from a functional component 
// and not a class component.
function WithParams(props){
    let params = useParams();
    return <Welcome {...props} params={params}/>
}

// actual class component defintion
class Welcome extends Component {
    render() {
        return (
            <div>
                <h1>Hello {this.props.params.name}! You are on HomePage. Manage your <Link to="/todo">Here</Link></h1>
            </div>
        )
    }
}

export default WithParams;