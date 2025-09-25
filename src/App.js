import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import State1 from './Hooks/UseState/State1';
import State2 from './Hooks/UseState/State2';
import Effect1 from './Hooks/UseEffects/Effect1';
import Effect2 from './Hooks/UseEffects/Effect2';
import Ref1 from './Hooks/UseRef/Ref1';
import Memo1 from './Hooks/UseMemo/Memo1';
import Memo2 from './Hooks/UseMemo/Memo2';
import ParentComponent from './Hooks/UseCallback/ParentComponent';
import CounterCustom from './Hooks/Custom/CounterCustom';
import CounterRedux from './Redux/Simple_Redux/CounterRedux';
import CounterSlicer from './Redux/Redux_Slice/CounterSlicer';
import Products from './Redux/Redux_Thunk/Products';



function App() {
  return (
  <>
  {/* <State1/> */}
  {/* <State2/> */}
  {/* <Effect1/> */}
  {/* <Effect2/> */}
  {/* <Ref1/> */}
  {/* <Memo1/> */}
  {/* <Memo2/> */}
  {/* <ParentComponent/> */}
  {/* <CounterCustom/> */}
  {/* <CounterRedux/> */}
  {/* <CounterSlicer/> */}
  <Products/>
  </>
  );
}

export default App;
