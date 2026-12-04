import { TdsSlider } from '@scania/tegel-react';
import { useState } from 'react';

const Slider = () => {
  const [value, setValue] = useState<string>('10');
  const [leftValue, setLeftValue] = useState<string>('30');
  const [rightValue, setRightValue] = useState<string>('70');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h1>Slider</h1>

      <div id="simple-slider">
        <h3>Simple Slider with Label</h3>
        <TdsSlider
          label="This is a Label for the Simple Slider"
          min="0"
          max="100"
          value={value}
          onTdsInput={(event) => setValue(event.target.value)}
        ></TdsSlider>
        <p>Note: This slider has value {value}. Drag the thumb to see the value change.</p>
      </div>

      <div id="simple-slider-tooltip">
        <h3>Simple Slider with tooltip on hover</h3>
        <TdsSlider min="0" max="100" tooltipMode="hover"></TdsSlider>
      </div>

      <div id="controls-slider">
        <h3>Slider with Controls and tooltip on press</h3>
        <TdsSlider
          min="0"
          max="100"
          showTickNumbers
          ticks="4"
          tooltipMode="press"
          controls
        ></TdsSlider>
      </div>

      <div id="input-slider">
        <h3>Slider with Input field, without tick numbers</h3>
        <TdsSlider min="0" max="100" ticks="4" input></TdsSlider>
      </div>

      <div id="input-slider-decimal">
        <h3>Slider with decimal Input field, with tick numbers</h3>
        <TdsSlider min="0" max="10" showTickNumbers ticks="4" input step="0.1"></TdsSlider>
      </div>

      <div id="input-slider-read-only">
        <h3>Slider with Input field, Read Only</h3>
        <TdsSlider min="0" max="100" value="37" ticks="4" input readOnly></TdsSlider>
      </div>

      <div id="input-slider-disabled">
        <h3>Controls Slider, Disabled</h3>
        <TdsSlider
          min="0"
          max="100"
          value="85"
          showTickNumbers
          ticks="9"
          controls
          disabled
        ></TdsSlider>
      </div>

      <div id="reverse-slider">
        <h3>Reverse Slider</h3>
        <TdsSlider
          type="reverse"
          min="0"
          max="100"
          value="85"
          showTickNumbers
          ticks="9"
          controls
        ></TdsSlider>
      </div>

      <div id="range-slider">
        <h3>Range Slider</h3>
        <TdsSlider
          type="range"
          min="0"
          max="100"
          leftValue={leftValue}
          rightValue={rightValue}
          onTdsInput={(event) => {
            setLeftValue(event.detail.value);
            if (event.detail.rightValue) setRightValue(event.detail.rightValue);
          }}
          showTickNumbers
          ticks="9"
          tooltipMode="hover"
          input
        ></TdsSlider>
        <p>
          Note: This slider has left value {leftValue} and right value {rightValue}. Drag the thumb
          to see the value change.
        </p>
      </div>
    </div>
  );
};

export default Slider;
