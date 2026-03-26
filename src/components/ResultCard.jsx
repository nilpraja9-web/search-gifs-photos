import React, { memo } from "react";
import { Heart } from "lucide-react";
import { toggleLike } from "../redux/features/likedSlice";
import { useDispatch, useSelector } from "react-redux";

const ResultCard = memo(({ item, index }) => {
  const dispatch = useDispatch();
  
  // Optimized selector to only trigger re-render if this item's like status changes
  const isLiked = useSelector((state) => 
    state.liked.likedItems.some((i) => i.id === item.id)
  );

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleLike(item));
  };
   
  const isAboveFold = index < 4;

  return (
    <div className="w-80 h-80 bg-amber-50 rounded-xl relative overflow-hidden">
      <a target='_blank' rel="noopener noreferrer" href={item.url} className="h-full block">
        {item.type === "photo" && (
          <img
            src={item.thumbnail} // Use regular size instead of full size for grid
            alt={item.title}
            loading={isAboveFold ? "eager" : "lazy"}
            fetchPriority={isAboveFold ? "high" : "auto"}
            className="w-full h-full object-cover object-center"
          />
        )}

        {item.type === "video" && (
          <video
            autoPlay
            loop
            muted
            playsInline
            src={item.src}
            className="w-full h-full object-cover object-center"
          />
        )}

        {item.type === "gif" && (
          <img
            src={item.thumbnail}
            alt={item.title}
            loading={isAboveFold ? "eager" : "lazy"}
            className="w-full h-full object-cover object-center"
          />
        )}
      </a>
      <div id='bottom' className="flex justify-between gap-3 items-center absolute bottom-0 left-0 w-full text-white text-sm p-2 bg-gradient-to-t from-black/60 to-transparent">
        <h2 className="text-xl font-semibold capitalize truncate pr-2">{item.title}</h2>
        <button
          onClick={handleLike}
          aria-label={isLiked ? "Unlike" : "Like"}
          className="bg-white/80 backdrop-blur-sm rounded-full p-2 hover:scale-110 transition shrink-0"
        >
          <Heart
            size={22} 
            className={`transition ${
              isLiked
                ? "fill-red-500 text-red-500 drop-shadow-[0_0_4px_rgba(239,68,68,0.5)]"
                : "text-gray-700"
            }`}
          />
        </button>
      </div>
    </div>
  );
});

ResultCard.displayName = "ResultCard";

export default ResultCard;
