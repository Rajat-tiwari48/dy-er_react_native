import React from "react";
import PopupContainer from "./PopupContainer";
import InputField from "./InputField";


const EditProfilePopup=(props: any)=>{

  const {
    isOpen,
    onClosed
  } = props

  return(
    <PopupContainer
      isOpen={isOpen}
      onClosed={onClosed}
    >
      <InputField
        ref={desRef}
        label="Designation"
        placeholder="e.g. Teacher"
        onChangeText={(text: any)=>setDesignation(text)}
        onSubmitEditing={()=>companyRef.current.focus()}
        returnKeyType="next"
      />
      <InputField
        ref={companyRef}
        label="Company/Organization"
        placeholder="e.g. Govt School, Pabra"
        onChangeText={(text: any)=>setCompany(text)}
      />
    </PopupContainer>
  )
}

export default EditProfilePopup