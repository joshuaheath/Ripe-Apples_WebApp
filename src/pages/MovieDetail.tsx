import { useEffect, useState } from "react";
import { useParams } from 'react-router'

type Genre = {
  id: number;
  title: string;
}

type AudienceRating = {
  id: number;
  title: string;
}

type User = {
  name: string;
}

type Review = {
  id: number;
  movieId: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user: User;
}

type MovieDetail = {
  id: number;
  genre: Genre;
  audienceRating: AudienceRating;
  title: string;
  runtimeMin: number;
  synopsis: string;
  imageUrl: string;
  releaseDate: string;
  reviews: Review[];
}

export default function MovieDetail() {

  // useParams returns an object with one entry for every :something in the route path
  const { id } = useParams<{ id: string }>();

  return (
    <h1 className="text-3xl font-bold text-title font-display">
      🍎 Movie Detail | ID: {id}
    </h1>

)
}