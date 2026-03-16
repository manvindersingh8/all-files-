import React from "react";
import TaskItem from "./taskItem";
const List = (props) => {
  const { tasks, removeItem,editItem } = props;
  return (
    <div>
      {tasks.length === 0 ? (
        <div>
          <h2>No Tasks Found</h2>
          <p>Add your first task</p>
        </div>
      ) : (
        <h2>Tasks-{tasks.length}</h2>
      )}
      {tasks.map((ele) => (
        <TaskItem key={ele._id} {...ele} removeItem={removeItem} editItem={editItem} />
      ))}
    </div>
  );
};
export default List;
