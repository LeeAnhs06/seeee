import { Alert } from "antd";

type Props = {
  successtext: string;
};

export default function Success2({ successtext }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
      }}
    >
      <Alert
        message="Success"
        description={successtext}
        type="success"
        showIcon
        style={{
          width: "fit-content",
          maxWidth: 350,
        }}
      />
    </div>
  );
}
