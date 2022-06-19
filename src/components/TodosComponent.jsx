import { Component } from "react";

class TodosComponent extends Component {

    constructor(props){
        super(props)
        this.state = {
            todos :[
                {id: 1, desc: 'Learn React'},
                {id: 2, desc: 'Learn Spring'},
                {id: 3, desc: 'Learn JPA'},
            ]
        }
    }

    render() {
        return (
            <div>
                <h1>Todo Tasks</h1>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>DESCRIPTION</th>
                        </tr>
                    </thead>
                    <tbody> {
                        this.state.todos.map (
                            todo => 
                            <tr>
                                <td>{todo.id}</td>
                                <td>{todo.desc}</td>
                            </tr>
                        )
                    }
                    </tbody>
                </table>
            </div>
        )
    }
}

export default TodosComponent;