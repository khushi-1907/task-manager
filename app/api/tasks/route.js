import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Task from "@/models/Task";

// GET all tasks
export async function GET() {
    await connectDB();
    const tasks = await Task.find().sort({ createdAt: -1 });
    const transformedTasks = tasks.map(task => ({
        id: task._id.toString(),
        title: task.title,
        description: task.description,
        deadline: task.deadline,
        completed: task.completed,
    }));
    return NextResponse.json(transformedTasks);
}

// CREATE task
export async function POST(req) {
    await connectDB();
    const data = await req.json();
    const task = await Task.create(data);
    return NextResponse.json({
        id: task._id.toString(),
        title: task.title,
        description: task.description,
        deadline: task.deadline,
        completed: task.completed,
    }, { status: 201 });
}

// UPDATE / DELETE by id
export async function PUT(req) {
    await connectDB();
    const { id, ...rest } = await req.json();
    const task = await Task.findByIdAndUpdate(id, rest, { new: true });
    return NextResponse.json({
        id: task._id.toString(),
        title: task.title,
        description: task.description,
        deadline: task.deadline,
        completed: task.completed,
    });
}

export async function DELETE(req) {
    await connectDB();
    const { id } = await req.json();
    await Task.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
}
