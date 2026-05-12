import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    nextSong,
    setCurrentTime,
    setDuration,
} from "../features/Songsclice";

export const useSong = () => {

    const {
        currentSong,
        isPlaying,
        isRepeat,
        seekRequested,
    } = useSelector((store) => store.music);

    const dispatch = useDispatch();

    
    const audioRef = useRef(new Audio());

 
    useEffect(() => {

        if (!currentSong) return;

        const audio = audioRef.current;

        // New Song URL
        audio.src = currentSong.url;

        // Load audio
        audio.load();

        // Volume
        audio.volume = 1;

        // Play
        audio.play()
            .then(() => {
                console.log("Song Playing ✅");
            })
            .catch((err) => {
                console.log("Audio Error ❌", err);
            });

    }, [currentSong]);

   
    useEffect(() => {

        if (!currentSong) return;

        const audio = audioRef.current;

        if (isPlaying) {

            audio.play()
                .then(() => {
                    console.log("Resumed ▶️");
                })
                .catch((err) => {
                    console.log("Resume Error ❌", err);
                });

        } else {

            audio.pause();

        }

    }, [isPlaying]);

   
    useEffect(() => {

        const audio = audioRef.current;

        audio.onended = () => {

            if (isRepeat) {

                audio.currentTime = 0;
                audio.play();

            } else {

                dispatch(nextSong());

            }

        };

    }, [isRepeat]);

   
    useEffect(() => {

        const audio = audioRef.current;

        const handleTimeUpdate = () => {
            dispatch(setCurrentTime(audio.currentTime));
        };

        const handleLoadedMetadata = () => {
            dispatch(setDuration(audio.duration));
        };

        audio.addEventListener("timeupdate", handleTimeUpdate);

        audio.addEventListener(
            "loadedmetadata",
            handleLoadedMetadata
        );

        return () => {

            audio.removeEventListener(
                "timeupdate",
                handleTimeUpdate
            );

            audio.removeEventListener(
                "loadedmetadata",
                handleLoadedMetadata
            );
        };

    }, []);

   
    
    useEffect(() => {

        if (
            seekRequested !== null &&
            seekRequested !== undefined
        ) {

            audioRef.current.currentTime = seekRequested;

        }

    }, [seekRequested]);

};