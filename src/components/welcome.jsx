import React from "react";

const WelcomePage = ({setMode}) => (
    <div className="main-container">
        <div className="header">
            <h1 className="header-text">Welcome to the Linear Algebra Quiz</h1>
        </div>
        <div className="content">
            <p>
                This quiz covers material from the Linear Algebra 1 and 2 courses at the University of Luxembourg.
                Topics 1–3 (Linear Systems, Matrices and Matrix Operations, Euclidean Vector Spaces) correspond to LA1;
                topics 4–7 (Eigenvalues and Eigenvectors, Inner Product Spaces, Orthogonality and Symmetry, Linear Transformations) correspond to LA2.
            </p>
            <h2>Rules:</h2>
            <ul className="list">
                <li>In <strong>Training Mode</strong>, questions are split into many small subtopics and are not mixed.<br/></li>
                <li>In <strong>Test Mode</strong>, questions cover whole topics and are shuffled. You will have 20 minutes to solve 15 questions.</li>
                <li>Fully correct answers give you 1 point, partially correct - 0.5 points and wrong answers - 0 points.<br/></li>
            </ul>
            <h2>Good luck!</h2>
        </div>
        <div className="footer">
            <button className="btn-train" onClick={() => setMode("train")}>Train Mode</button>
            <button className="btn-test" onClick={() => setMode("test")}>Test Mode</button>
        </div>
        <div className="feedback">
            Found an error? Open an issue on <a href="https://github.com/carahobohm/laquiz/issues" target="_blank" rel="noreferrer">GitHub</a>.
        </div>
    </div>
);

export default WelcomePage;
