import React from 'react'

function Register() {
  return (
    <div>
        <form>
            <h3>Register</h3>
            <label>username</label>
            <input type='text' placeholder='enter your name'/> <br></br>
            <label>email</label>
            <input type='email' placeholder='enter your email'/> <br></br>
            <input type='submit'/>
        </form>
    </div>
  )
}

export default Register