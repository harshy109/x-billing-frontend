import Input from "../Input/Input";

function PhoneInput(props) {
  return (
    <Input
      type="tel"
      placeholder="+91 XXXXX XXXXX"
      {...props}
    />
  );
}

export default PhoneInput;