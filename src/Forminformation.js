import "./Form.css"
import Model from "./Model";
import { useState } from "react"
import MyComponent from "./MyComponent";
export default function Forminformation() {
    const[errorMessage ,setErrorMessage] = useState(null)
    const[showmode , setshowmodel] =useState (false)
    const [loanInputs, setLoanInputs] = useState({
      name: "",
      age: "",
      phoneNumber: "",
      isEmployee : false,
      salary :""
    });

    function handleFormSubmit(event){
        event.preventDefault();
        setErrorMessage(null)
        const{age , phoneNumber} =loanInputs;
        if(age <18 || age >100){
            setErrorMessage("The age is allowed")
        }else if(phoneNumber.length<10 || phoneNumber.length>12){
            setErrorMessage("Phone Number Format Is Incorrect")
        }
       setshowmodel(true)
      
    }

    const disableAll=
    loanInputs.name == "" ||
    loanInputs.age == "" ||
    loanInputs.phoneNumber == "" ;

  

    function hamdshow(){
        if (showmode){
            setshowmodel(false)
        }
        
    }

    function handlePhoneNymberInputChange(value){
      setLoanInputs({...loanInputs, phoneNumber: value})
    }

    function handleageInputChange(value){
        setLoanInputs({...loanInputs, age: value})
      }

      function handleNameInputChange(value){
        setLoanInputs({...loanInputs, name: value})
      }

      


    return(
        <div onClick={hamdshow}
        className="flex" style={{flexDirection:"column"}}>
            <form className="formc" style={{flexDirection:"column"}}>
                <h2>Requesting a Loan</h2>

                <hr style={{width:"100%"}}/>

            <MyComponent
           value={loanInputs.name}
           handleChange={handleNameInputChange}
           inputName="Name"/>

           <MyComponent
           value={loanInputs.phoneNumber}
           handleChange={handlePhoneNymberInputChange}
           inputName="Phone Number"/>

         <MyComponent
           value={loanInputs.age}
           handleChange={handleageInputChange}
           inputName="Age"/>

          
           
           <label>Are you an employee</label>
           <input type="checkbox"
           checked={loanInputs.isEmployee}
           onChange={(event) =>{
            setLoanInputs({...loanInputs , isEmployee : event.target.checked})
           }}/>
           
          
          

               <label>Salary:</label>
               <select
                 value={loanInputs.salary}
                 onChange={(event) =>{
                     setLoanInputs({...loanInputs , salary: event.target.value})
                 }}>
                <option>between 300$ and 500$</option>
                <option>between 500$ and 700$</option>
                <option>between 700$ and 900$</option>
               </select>

               <button 
               onClick={handleFormSubmit}
               disabled={disableAll}
               id="submit-loan-btn"
               className={disableAll ? "disabled111" :""}
               >subttim</button>
               
            </form>

           <Model errorMessage={errorMessage} isVisible={showmode}/>
        </div>
    )
}