import React from 'react'
import Video1 from "../../../videos/video1.mp4"
function secondSection() {
  return (
    <div>
        <div className="row p-2 p-sm-3 p-md-4 p-lg-5 d-flex justify-content-center align-items-center">
            <div className="col-12 col-lg-6 p-lg-5 ">
                <h1>RhythmRise 2025</h1>
                <p className='text-justify'>
                  RhythmRise Fest 2025 isn’t just another music festival — it’s the heartbeat of a generation. Imagine thousands of voices singing in unison, lights flashing like stars reborn, and the ground trembling under the weight of shared energy. Here, music speaks louder than words, transcending languages, cultures, and borders. It’s the place where strangers become family, and every drumbeat feels like it was written for your soul. The lineup is a tapestry of talent — from legendary performers who’ve defined decades, to fresh new artists bringing raw fire to the stage. But RhythmRise is more than just sound; it’s a journey. The food stalls carry flavors from around the world, the art installations spark wonder at every turn, and the air is charged with the electricity of connection. As the sun sets and the stage ignites, you’ll realize this isn’t just a night to remember, it’s a story to relive again and again. RhythmRise Fest 2025 proves that when humanity comes together under one rhythm, there’s no limit to what we can create. It’s not just music — it’s magic, it’s unity, it’s the rise of something bigger than all of us.
                </p>
              </div>
              <div className="col-12 col-lg-6 p-lg-5 ">
                <video className='rounded' src={Video1}  autoPlay loop muted playsInline style={{ width: "100%", height: "auto" }}/>
        </div>
        </div>
          
    </div>
  )
}

export default secondSection