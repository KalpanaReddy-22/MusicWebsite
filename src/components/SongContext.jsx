import React, { createContext, useState } from 'react'


export let addAlbumContext= createContext()
const SongContext = (props) => {
    let [songIndex, setSongIndex] = useState(null)
    const [isPlaying, setIsPlaying] = useState(true)
    let [audioPlayerData, setAudioPlayerData] = useState([])
  return (
    <addAlbumContext.Provider value={{songIndex, setSongIndex, isPlaying, setIsPlaying, audioPlayerData, setAudioPlayerData}}>
        {props.children}
    </addAlbumContext.Provider>
  )
}

export default SongContext