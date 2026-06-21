import React from "react";

class Form extends React.Component
{
    state =
    {
        ferstName:"",
        lastName:"",
        emile:""
    }
    update = (event) =>
    {
        this.setState({[event.target.name]:event.target.value});
    }
    render()
    {
        return(
            <div>
                <hr/>
                <h2>Form</h2>
                <form>
                    <input value={this.state.ferstName} name="ferstName"  onChange={this.update}/>
                    <input value={this.state.lastName} name="lastName" onChange={this.update}/>
                    <input value={this.state.emile} name="emile" onChange={this.update}/>
                </form>
                
                <p>{this.state.ferstName} {this.state.lastName} {this.state.emile}</p>
                <hr/>
            </div>
        )
    }
}
export default Form;