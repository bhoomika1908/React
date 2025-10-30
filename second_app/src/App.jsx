import './App.css'

function App() {


  return (
    <div id="root">
      <div id="form-box">
        <h1>Registration Form</h1>
        <input type="email" placeholder="email-id" required/> 
        <br/>
        <br/>
        <input type="password" placeholder="password" required /> 
        <br/>
        <br/>
        <input type="password" placeholder="retype-password" required />
        <br/>
        <br/>
        <input type="number" placeholder="phone-number" />
        <br/>
        <br/>
        <input type="number" placeholder="OTP" required /> 
        <br/>
        <br/>
        <input type="button" value="Register"/>
      </div>
    </div> 
  )
}

export default App
