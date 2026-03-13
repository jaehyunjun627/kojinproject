import { useEffect, useRef, useState } from "react";
import "./InputSquare.css";

function InputSquare({
  disabled = false,
  placeholder = "단어를 입력하세요",
  onSubmit,
}) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue || disabled) {
      return;
    }

    onSubmit(trimmedValue);
    setInputValue("");
  };

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  return (
    <div className="input-square">
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        disabled={disabled}
        onChange={(event) => setInputValue(event.target.value)}

        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleSubmit();
          }
        }}
        placeholder={placeholder}
      />
      <button type="button" onClick={handleSubmit} disabled={disabled}>
        입력
      </button>
    </div>
  );
}

export default InputSquare;
