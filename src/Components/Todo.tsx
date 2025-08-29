import { useReducer } from "react"
type Job={
    id:number,
    name:string,
    completed:boolean,
}
export default function Todo() {
    //khởi tạo state
    const initialJob={
        jobs:[
            {
                id:1,
                name:"học react hook",
                completed:true
            },
            {
                id:2,
                name:"học python",
                completed:false
            },
        ]
    }
    //tạo hàm reducer
    const todoReducer=(state:any,action:any)=>{
        console.log("action",action);
        switch(action.type){
            case "ADD":
                return {jobs:[...state.job,action.payload]}
                break;
            case "DELETE":
                //xoá công việc
                break;
            default:
                return state
        }
    };
    const[state,dispatch] = useReducer(todoReducer, initialJob);
    const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        //tên công việc người dùng nhập
        state.taskName = e.target.value;
        
    }
    const addTodo=()=>{
        //tạo công việc mới
        let newJob={
            id:state.jobs.length+1,
            name:state.taskName,
            completed:"",
        }
        dispatch({type:"ADD",payload:"công việc mới"})
    }
  return (
    <div>
      <h1>Ứng dụng Todo</h1>
      <input type="text" placeholder="Nhập tên công việc" />
      <button>Thêm công việc</button>
      <h2>Danh sách công việc</h2>
      {state.jobs.map((item:Job, index:number) => {
            return (
                <li key={index}>
                    {item.name}
                    <button>xoá</button>
                    <button>sửa</button>
                </li>
            );
        })}
    </div>
  );
}