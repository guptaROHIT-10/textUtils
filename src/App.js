// import logo from './logo.svg';
import './App.css';

import Navbar from './components/Navbar';

import Alert from './components/Alert';

import Textform from './components/Textform';

// import About from './components/About';

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from 'react-router-dom';

import { useState } from 'react';

function App() {
  const [mode, setmode] = useState('light');

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 2000)
  }

  const romoveBodyBg = () => {
    document.body.classList.remove('bg-primary')
    document.body.classList.remove('bg-secondry')
    document.body.classList.remove('bg-success')
    document.body.classList.remove('bg-danger')
  }
  const togglemode = (cls) => {
    romoveBodyBg();
    document.body.classList = ('bg-' + cls)
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = '#2a2a54'
      showAlert("Dark Mode is Enabled", "success");
    }
    else {
      setmode('light');
      document.body.style.backgroundColor = 'white'
      showAlert("Light Mode is Enabled", "success");
    }
  }


  return (
    <>
    {/* <Router> */}
      <Navbar title="Search Bar" mode={mode} togglemode={togglemode} HomeText="Home" linkText="About" />

      <Alert alert={alert} />
        <div className='container my-3'>
          {/* <Routes>
            <Route exact path="/" element={ */}
              <Textform
                showAlert={showAlert}
                heading="Enter the Text to Convert in Upper or Lower Case"
                mode={mode}
              />
            {/* } />
            <Route exact path="/about" element={<About />} />
          </Routes> */}
        </div>
      {/* </Router> */}

      {/* <About /> */}

    </>

  );
}

export default App;