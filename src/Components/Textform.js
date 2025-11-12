import React, { useState } from "react";

export default function Textform(props) {
  const handleupclick = () => {
    let newtext = text.toUpperCase();
    settext(newtext);
    props.showalert("Converted to uppercase","Success");
  };
  const handleloclick = () => {
    let newtext = text.toLowerCase();
    settext(newtext);
    props.showalert("Converted to lowercase","Success");
  };
  const handleCclick = () => {
    let newtext = text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    settext(newtext);
    props.showalert("First letters are capitilized","Success");
  };
  const handleclearclick = () => {
    let newtext = "";
    settext(newtext);
    props.showalert("Text cleared","Success");
  };
  const handleOnChange = (event) => {
    //console.log("On change");
    settext(event.target.value);
  };
  const [text, settext] = useState("");

  return (
    <>
      <div
        className="container"
        style={{color: props.mode === 'dark' ? 'white' : 'black' }}
      >
        <h4>{props.heading}</h4>
        <div className="my-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === 'dark' ?'grey': 'white',
              color: props.mode === 'dark' ? 'white': 'black'
            }}
            id="myid"
            rows="8"
          >
          </textarea>
        </div>
        <button className="btn btn-primary my-3 mx-2" onClick={handleupclick}>
          Convert To UpperCase
        </button>
        <button className="btn btn-primary my-3 mx-2" onClick={handleloclick}>
          Convert To LowerCase
        </button>
        <button className="btn btn-primary my-3 mx-2" onClick={handleCclick}>
          Capitilize First Word
        </button>
        <button
          className="btn btn-primary my-3 mx-2"
          onClick={handleclearclick}
        >
          Clear Text
        </button>
      </div>

      <div
        className="container my-3"
        style={{ color: props.mode === 'dark' ? 'white' :'black' }}
      >
        <h3>Your Text Summary</h3>
        <p>
          {" "}
          Words: {text.split(" ").length} Characters: {text.length}
        </p>
        <p>{0.008 * text.split(" ").length} Minutes Read</p>
        <h4>Preview</h4>
        <p>{text}</p>
      </div>
    </>
  );
}
