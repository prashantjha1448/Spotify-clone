import { useEffect } from "react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSongs } from "../features/Songsclice";

export let useSong = ()=>{
    let {currentSong , isPlaying} = useSelector((store)=>store.music)

    let dispatch = useDispatch()
    let audioRef = useRef(new Audio());

    useEffect(()=>{
        if(currentSong){
            audioRef.current.src = currentSong.url;
            audioRef.current.play()
        }
    },[currentSong])

    let handleplay = (song)=>{
        dispatch(addSongs(song))
    }

    return {
        handleplay,
        audioRef,
        dispatch
    }


}