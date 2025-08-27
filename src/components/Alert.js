import React from 'react'

export default function Alert(props) {
   const Capitalize = (word) => {
      const lower = word.toLowerCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
   return (
      <div>
        {props.alert && (
         <div className={`alert alert-${props.alert.type} d-flex align-items-center`} role="alert">
            <strong>{Capitalize(props.alert.type)}</strong>: {props.alert.msg}
            
         </div>
        )}
      </div>
   )
}

/* <div class="alert alert-success" role="alert">
  A simple success alert—check it out!
</div> */