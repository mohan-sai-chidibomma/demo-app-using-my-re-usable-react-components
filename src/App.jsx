import "./App.css";
import {
  Button,
  Accordion,
  Carousel,
  Table,
  Pagination,
  Modal,
} from "@mohansai850/react-components";
import React, { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h1>Something wrong</h1>
        <p>Please try again later</p>
      </Modal>
      <div className="container">
        <Carousel />
        <Accordion />
        <Table />
        <Pagination totalRecords={150} limit={15} />
        <Button type="button" onClick={() => setIsOpen(true)}>
          Show Modal
        </Button>
      </div>
    </>
  );
}

// function App() {
//   console.log("app");
//   const [data, setData] = useState([]);
//   const getData = async () => {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await res.json();
//     setData(data);
//   };
//   // useEffect(() => {
//   //   getData();
//   // }, []);
//   const memoizedChild = useMemo(() => <h1>hi</h1>, []);
//   return (
//     <>
//       <button type="button" onClick={getData}>
//         Click me
//       </button>
//       <MemoizedChild>{memoizedChild}</MemoizedChild>
//     </>
//   );
// }

export default App;
