import React from 'react'
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';



export default function Navbar(props) {
  return (
    <nav className={`navbar bg-${props.mode} border-bottom border-body`} data-bs-theme={props.mode} >


      <div className="container-fluid">
        <a className="navbar-brand" href="/">{props.title}</a>

        <div className="form-check form-switch">
          <input className="form-check-input" onClick={props.togglemode} type="checkbox" role="switch" id="switchCheckDefault" />
          <label className={`form-check-label text-${props.mode === 'dark' ? 'light' : 'dark'}`} htmlFor="switchCheckDefault">{props.mode === 'light' ? 'Enable Dark Mode' : 'Enable Light Mode'}</label>
        </div>

        <div className="d-flex">
          <div className="bg-primary rounded mx-2" onClick={() => {
            props.togglemode('primary')
          }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
          <div className="bg-secondary rounded mx-2" onClick={() => {
            props.togglemode('secondary')
          }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
          <div className="bg-success rounded mx-2" onClick={() => {
            props.togglemode('success')
          }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
          <div className="bg-danger rounded mx-2" onClick={() => {
            props.togglemode('danger')
          }} style={{ height: '30px', width: '30px', cursor: 'pointer' }}></div>
        </div>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">{props.HomeText}</Link>
            </li> */}
            {/* <li className="nav-item">
              <Link className="nav-link" to="/about">{props.linkText}</Link>
              
            </li> */}
          </ul>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav >
  )
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  HomeText: PropTypes.string.isRequired
}

Navbar.defaultProps = {
  linkText: 'Search'
}