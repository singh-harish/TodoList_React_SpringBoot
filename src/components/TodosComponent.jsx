import { Component } from "react";

class TodosComponent extends Component {

    constructor(props){
        super(props)
        this.state = {
            todos :[
                {id: 1, desc: 'Learn React', done: false, compDate: new Date()},
                {id: 2, desc: 'Learn Spring', done: false, compDate: new Date()},
                {id: 3, desc: 'Learn JPA', done: false, compDate: new Date()},
            ]
        }
    }

    render() {
        return (
            <div className="container">
                <h1>Todo Tasks</h1>
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>DESCRIPTION</th>
                            <th>IS COMPLETED ?</th>
                            <th>DATE OF COMPLETION</th>
                        </tr>
                    </thead>
                    <tbody> {
                        this.state.todos.map (
                            todo => 
                            <tr>
                                <td>{todo.id}</td>
                                <td>{todo.desc}</td>
                                <td>{todo.done.toString()}</td>
                                <td>{todo.compDate.toString()}</td>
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