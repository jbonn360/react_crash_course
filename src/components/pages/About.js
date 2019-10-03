import React from 'react';

//This is equivalent of exporting it at the bottom of the file
export default function About(){
    return (
        // React.Fragment is very helpful as it does not show up in the DOM 
        // but it allows you to return 1 single object as required by JSX
        <React.Fragment>
            <h1>About</h1>
            <p>Thus is the Todo List app v1.0.0. It is part of a React crash course</p>
        </React.Fragment>
    )
}