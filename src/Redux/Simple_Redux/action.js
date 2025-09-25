//Action Type
export const Inc="Inc";
export const Dec="Dec";

//Action Creators
export const Increment=()=>{
    return{
        type:Inc
    }
}

export const Decrement=()=>{
    return{
        type:Dec
    }
}