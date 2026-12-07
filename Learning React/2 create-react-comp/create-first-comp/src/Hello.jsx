function Greeting(){
  let myName = "MZ Ryees";
  let information = () => {
    return "I am a student of React and Redux Course"
  }
  return <p>Hello, this is {myName} and {information()} Speaking..</p>
}
export default Greeting;