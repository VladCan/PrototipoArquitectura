import React from 'react'
import { useNavigate } from 'react-router-dom'

// import { useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";
// import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

const eventosData = [
  {
    title: 'Concierto al aire libre',
    onlyMembers: true,
    date:  '13/05/2024',
    hours: '18:00 - 20:00h',
  },
  {
    title: 'Torneo de ajedrez',
    onlyMembers: false,
    date:  '20/05/2024',
    hours: '10:00 - 13:00h',
  },
  {
    title: 'Exposición de arte local',
    onlyMembers: true,
    date:  '27/05/2024',
    hours: '16:00 - 18:00h',
  },
  {
    title: 'Cine al aire libre',
    onlyMembers: false,
    date:  '03/06/2024',
    hours: '20:00 - 22:00h',
  },

]

export default function Eventos() {
  const navigate = useNavigate()

  return (
    <>
      <Button variant={null} className="mb-4 flex items-center gap-2 bg-amber-400 !text-purple-600" onClick={() => navigate(-1)}>
        <span className="text-lg">←</span> Regresar
      </Button>
      <button className='text-purple-600 bg-red-500 border border-red-300 p-96' type="button" >
        Probando 1
      </button>
      <p className='text-purple-600'>
        Probando 2
      </p>
    </>
  )

  // return (
  //   <div className="p-8 max-w-4xl mx-auto">
  //     <h1 className="text-3xl font-bold">Eventos</h1>
  //     <p className="mt-4 text-gray-600">
  //       Aquí encontrarás todos los eventos del club.
  //     </p>
      
  //   </div>
  // )
}
