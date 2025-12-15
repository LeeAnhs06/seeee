import { Alert } from "antd";
type prop={
    errortext:string
}
export default function Error({errortext}:prop) {
  return (
    <div style={{
      position: "fixed",
      top: 20,
      right: 20,
      zIndex: 9999,
    }}>
      <Alert
        message="Error"
        description={errortext}
        type="error"
        showIcon
        style={{width:"fit-content",maxWidth:400}}
      />
    </div>
  );
}
