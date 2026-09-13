import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const dataFilePath = path.join(process.cwd(), 'data', 'views.json');

function getCount() {
  let count = 0;
  if (fs.existsSync(dataFilePath)) {
    try {
      const data = fs.readFileSync(dataFilePath, 'utf8');
      count = JSON.parse(data).views || 0;
    } catch (e) {
      console.error("Error parsing views.json", e);
    }
  }
  return count;
}

export async function GET() {
  try {
    const count = getCount();
    // 1 real view = 100 display views
    return NextResponse.json({ realViews: count, displayViews: count * 100 });
  } catch (error) {
    return NextResponse.json({ displayViews: 0 }, { status: 500 });
  }
}

export async function POST() {
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    let count = getCount();
    count += 1;
    fs.writeFileSync(dataFilePath, JSON.stringify({ views: count }));

    return NextResponse.json({ realViews: count, displayViews: count * 100 });
  } catch (error) {
    return NextResponse.json({ displayViews: 0 }, { status: 500 });
  }
}
