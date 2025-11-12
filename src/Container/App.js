import React, { Component } from "react";
import Searchinput from "../Component/Searchinput";
import CardList from "../Component/CardList";
import Scroll from "../Component/Scroll";
import "./index.css";


class App extends Component {
    constructor() {
        super()
        this.state = {
            robots: [],
            searchfield: ""
        }
    }
    componentDidMount(){
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(users => this.setState({ robots: users }));
    }

    onSearchChange = (event) =>{
        this.setState({ searchfield: event.target.value });
    }
    
    render(){

        const filteredRobots = this.state.robots.filter(r => {
            return r.name.toLowerCase().includes(this.state.searchfield.toLowerCase());
        })
        
        if(this.state.robots.length === 0){
            return (
                <div 
                className="tc App"
                style={{height:"100vh", display:"flex", justifyContent:"center", alignItems:"center", width:"100%", flexDirection:"column"}}>
                    <h1 className="f1">RoboFriends</h1>
                    <Searchinput searchChange={ this.onSearchChange }/>
                    <div 
                    style={{flex:1, fontSize:"24px", fontWeight:"bold", display:"flex", justifyContent:"center", alignItems:"center"}}
                    >Loading...</div>
                </div>
            );
        } else if(filteredRobots.length === 0){
            return (
                <div 
                className="tc App"
                style={{height:"100vh", display:"flex", justifyContent:"center", alignItems:"center", width:"100%", flexDirection:"column"}}>
                    <h1 className="f1">RoboFriends</h1>
                    <Searchinput searchChange={ this.onSearchChange }/>
                    <div 
                    style={{flex:1, fontSize:"24px", fontWeight:"bold", display:"flex", justifyContent:"center", alignItems:"center"}}
                    >No Robot Found!</div>
                </div>
            );
        }

        else{
            return(
                <>
                    <div className="tc App">
                        <h1 className="f1">RoboFriends</h1>
                        <Searchinput searchChange={ this.onSearchChange }/>
                        <Scroll>
                            <CardList robots={ filteredRobots } />
                        </Scroll>
                    </div>
                </>
            )
        }
    }

}

export default App;