import axios from "axios";
import { NextRequest, NextResponse } from "next/server";



export async function POST(req:NextRequest){
    const reqPayload = await req.json();


    const res = await axios.post("http://127.0.0.1:5000/predict_kidney",reqPayload)

    console.log(res.data)

    return NextResponse.json({
        response:res.data
    })
}