export default function model({isVisible , errorMessage =null}){
    if(isVisible){

        return(
            <div id="model1">
                <div id="model2">
                    <h1 style={{color : errorMessage ? "red" :"green"}}>
                        {errorMessage != null ? errorMessage :"The Form Has Been Submitted Successfully"}
                    </h1>
                </div>
            </div>
        )
    }else{
        return(<></>)
    }
    
}