import {Button, FormControl, FormLabel, Input} from "@chakra-ui/react";
import React, {useState} from "react";
import bg from '../assets/bg.jpg'
import reqst from "../utils/axios";
import useAccess from "../hooks/useAccess";
import useNotification from "../hooks/useNotification";

export default function AuthPage(){
    const [login, setLogin] = useState(true)
    const [spin, setSpin] = useState(false)
    const { saveToken } = useAccess()
    const { notify, showError } = useNotification();

    const submit = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSpin(true);
        let path = login ? "/login" : "/create-account";
        let form = new FormData(e.currentTarget)
        let data = {userName: form.get('userName'), password: form.get("password"), confirm: form.get("confirm")}
        console.log("FRONTEND SENDING DATA:", data);
        await reqst.post(path, data)
            .then(({data}) => {
                notify(data.message)
                saveToken(data.token)
            })
            .catch(err => {
                showError(err)
            })
            .finally(()=>setSpin(false))
    }


    return <div style={{backgroundImage: `url(${bg})`}} className={"w-screen h-screen darken bg-blend-darken flex justify-center flex-col bg-center bg-black bg-opacity-0 "}>
        <h1 className={"m-auto w-max max-w-full h-max text-white"}>GAMERS MANAGEMENT SYSTEM</h1>
        <form onSubmit={submit} className={"bg-white bg-opacity-5 text-white m-auto backdrop-blur-2xl h-max p-5 grid shadow-md min-w-[40%] gap-4 max-w-md"}>
            <h1>{login?"Login":"Create Account"}</h1>
            <FormControl>
                <FormLabel>Username</FormLabel>
                <Input name={"userName"} required={true} />
            </FormControl>
            <FormControl>
                <FormLabel>Password</FormLabel>
                <Input name={'password'} required={true} />
            </FormControl>
            {!login && <FormControl>
                <FormLabel>Confirm</FormLabel>
                <Input name={"confirm"} required={true} />
            </FormControl>}
            <Button isLoading={spin} disabled={spin} type={'submit'} colorScheme={"blue"} variant={"solid"} >
                {login ? "Login" : "Create account"}
            </Button>

            <Button type={"button"} onClick={()=>setLogin(!login)}>{login?"Create account instead!":"Login instead!"}</Button>
        </form>
    </div>
}

