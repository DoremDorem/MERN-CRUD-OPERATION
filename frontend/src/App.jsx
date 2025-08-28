import { DeleteFilled, DeleteOutlined, EditFilled, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Table,Image, Modal,Input, Select, message} from "antd";
import {Form} from "antd";
import { useEffect, useState } from "react";
import axios from 'axios';
import { useForm } from "antd/es/form/Form";
import useSwr,{mutate} from "swr";

axios.defaults.baseURL='http://localhost:8000';
const App=()=>{
  const columns=[
    {
      title:'Profile',
      dataIndex:'profile',
      key:'profile',
      render:(_,obj)=>(
        <Image src={obj.profile} width={40} className="rounded-full"/>
      )
    },
    {
      title:'Name',
      dataIndex:'name',
      key:'name'
    },
    {
      title:'Email',
      dataIndex:'email',
      key:'email'
    },
    {
      title:'Mobile',
      dataIndex:'mobile',
      key:'mobile'
    },
    {
      title:'DOB',
      dataIndex:'dob',
      key:'dob'
    },
    {
      title:'Gender',
      dataIndex:'gender',
      key:'gender'
    },
    {
      title:'Address',
      dataIndex:'address',
      key:'address'
    },
    {
      title:'Action',
      dataIndex:'action',
      key:'action',
      render:(_,obj)=>(
        <div>
          <Button
          style={{color:'green'}}
          icon={<EditFilled/>}
          shape="circle"
          type="text"
          onClick={()=>onEdit(obj)}
          />
           <Button
          style={{color:'red'}}
          icon={<DeleteFilled/>}
          shape="circle"
          type="text"
          onClick={()=>onDelete(obj._id)}
          />
        </div>
      )
    },
  ]
  const fetcher=async(url)=>{
    try{
      const {data}=await axios.get(url);
      return data;
    }
    catch(err){
      return null;
    }
  }
  const {data,error}=useSwr(
    '/register',
      fetcher
  ) 
  console.log(data,error);
  const [regForm]=Form.useForm();
  const [modal,setModal]=useState(false);
  const [disabled,setDisabled]=useState(false);
  const [imgUrl,setImgUrl]=useState(null);
  const [id,setId]=useState(null);
  const handleImage=(e)=>{
    const file=e.target.files[0];
    const fReader=new FileReader();
    if(file.size<=60000){
      setDisabled(false);
      regForm.setFields([{name:'profile',errors:['']}]);
      fReader.readAsDataURL(file);
      fReader.onload=(ev)=>{
        const url=ev.target.result;
        setImgUrl(url);
      }
    }
    else{
         setDisabled(true);
         regForm.setFields([
          {
            name:'profile',
            errors:['profile size should be 60kb or less then 60kb']
          }
         ])
    }
  }
  const onDelete=async (id)=>{
    try{
        await axios.delete(`/register/${id}`);
        alert('data delete succesfully');
        mutate('/register');
    }
    catch(err){
      alert(err);
    }
  }
  const onEdit=(obj)=>{
    delete obj.profile;
    setModal(true);
    regForm.setFieldsValue(obj);
    setId(obj._id);
  }
  const onclose=()=>{
    setModal(false);
    setId(null);
    regForm.resetFields();
  }
  const onFinish=async (values)=>{
     imgUrl ? values.profile=imgUrl : values.profile='https://tse2.mm.bing.net/th?id=OIP.VWwq2xtthMXiOFa4IuqAwwHaHa&pid=Api&P=0&h=180'
     try{
        await axios.post('/register',values);
        setModal(false);
        regForm.resetFields();
        setImgUrl(null);
        mutate('/register');
        message.success("Registration Success");
     }
     catch(err){
      if(err.response.data.error.code==11000)
        return  regForm.setFields([{name:'email',errors:['email already exist']}])
      message.error('unable to insert data');
     }
  }
  const onUpdate=async (values)=>{
    imgUrl ? values.profile=imgUrl : delete values.profile
    try{
       await axios.put(`/register/${id}`,values);
       setModal(false);
       regForm.resetFields();
       setImgUrl(null);
       setId(null);
       mutate('/register');
       message.success("update Success");
    }
    catch(err){
     message.error('unable to insert data');
    }
 }
  return(
     <div className="min-h-screen bg-rose-100 flex flex-col items-center md:p-4">
      <div className="flex justify-between items-center bg-blue-500 w-10/12 my-5 p-4">
       <h1 className="text-white md:text-4xl text-2xl font-bold ">MERN CRUD OPERATION</h1>
       <Button icon={<PlusOutlined/>} shape="circle" size="large" onClick={()=>setModal(true)} className="bg-blue-700 text-white"/>
      </div>
       <Table 
        className="w-10/12"
        columns={columns}
        dataSource={data&&data.dbRes}
        pagination={{pageSize:5,position:['bottomCenter']}}
        scroll={{x:'max-content'}}
       />
       <Modal
        open={modal}
        footer={null}
        width={720}
        onCancel={onclose}
        title={
          <h1 className="text-2xl font-semibold">
            Registration Form
          </h1>
        }
       >
        <Form
         onFinish={id ? onUpdate:onFinish}
         layout="vertical"
         form={regForm}
        >
          <div className="grid md:grid-cols-2 gap-x-2">
          <Form.Item
          label="Profile"
          name="profile"
          >
             <Input type="file" size="large" onChange={(e)=>handleImage(e)}/>
          </Form.Item>
          <Form.Item
          label="Name"
          name="name"
          rules={[{required:true}]}
          >
             <Input size="large"/>
          </Form.Item>
          <Form.Item
          label="Email"
          name="email"
          rules={[{required:true}]}
          >
             <Input type="email" size="large"/>
          </Form.Item>
          <Form.Item
          label="Mobile"
          name="mobile"
          rules={[{required:true}]}
          >
             <Input type="number" size="large"/>
          </Form.Item>
          <Form.Item
          label="Dob"
          name="dob"
          rules={[{required:true}]}
          >
             <Input type="date" size="large"/>
          </Form.Item>
          <Form.Item
          label="Gender"
          name="gender"
          rules={[{required:true}]}
          >
            <Select className="custom-select" placeholder="select gender" size="large">
              <Select.Option value="male">Male</Select.Option>
              <Select.Option value="female">Female</Select.Option>
            </Select>
          </Form.Item>
          </div>
          <Form.Item
          label="Address"
          name="address"
          rules={[{required:true}]}
          >
            <Input.TextArea size="large"/>
          </Form.Item>
          <Form.Item>
            {
              id ? 
              <Button disabled={disabled} className="w-full font-semibold text-white" htmlType="submit" style={{backgroundColor:'red',color:'white',border:'0'}} size="large">
               Update
              </Button>
              :
              <Button disabled={disabled} className="w-full font-semibold text-white" htmlType="submit" style={{backgroundColor:'skyblue',color:'white',border:'0'}} size="large">
               Register Now
              </Button>
            }
          </Form.Item>
        </Form>
       </Modal>
     </div>
  )
}
export default App;