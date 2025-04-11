// import React from 'react'
import React, { useState } from 'react'

export default function Textform(props) {

  const handlupClick = () => {
    console.log("Uppercase was Clicked: " + text);
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to Upper Case", "Success")
  }

  const handLoClick = () => {
    console.log("Uppercase was Clicked: " + text);
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to Lower Case", "Success")
  }

  const handclearClick = () => {
    console.log("Cleared text ");
    alert(" Sure to Clear Text");
    let newText = '';
    setText(newText)
  }

  const handCopyClick = () => {
    navigator.clipboard.writeText(text)
      .then(() => {
        console.log("Copied text: " + text);
        alert("Text copied to clipboard!");
      })
  };

  const handleonChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  }
  const [text, setText] = useState('');
  // setText("New Text");
  return (
    <>
      <div className='container' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
        <h3>{props.heading}</h3>
        <div className="mb-3">
          <label htmlFor="myBox" className='form-label'>Example Text-area</label>
          <textarea className="form-control" value={text} onChange={handleonChange} style={{ backgroundColor: props.mode === 'dark' ? 'gray' : 'white', color: props.mode === 'dark' ? 'white' : 'black' }} id="myBox" rows="5" placeholder='Enter The Text...'>
          </textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handlupClick}>Click To UpperCase</button>

        <button className="btn btn-primary mx-1" onClick={handLoClick}>Click To LowerCase</button>

        <button className="btn btn-primary mx-1" onClick={handclearClick}>Clear Text</button>

        <button className="btn btn-primary mx-1" onClick={handCopyClick}>Copy Text</button>
      </div >
      <div className='container' style={{ color: props.mode === 'dark' ? 'white' : 'black' }} >
        <br />
        <h2>Your Text Summary: </h2>
        <p>{text.split(" ").length} Words & {text.length} Characters</p>
        <p>{0.008 * text.split(" ").length} read Minutes</p>
      </div>
    </>
  )
}