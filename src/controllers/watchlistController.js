import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  try {
    const { movieId, status, rating, notes } = req.body;

    // verify movie exists
    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
    });

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // check if already added
    const existingInWatchlist = await prisma.watchlist.findUnique({
      where: {
        userId_movieId: {
          userId: req.user.id,
          movieId: movieId,
        },
      },
    });

    if (existingInWatchlist) {
      return res.status(400).json({ error: "Movie already in watchlist" });
    }

    // add to watchlist
    const watchlistItem = await prisma.watchlist.create({
      data: {
        userId: req.user.id,
        movieId,
        status: status || "PLANNED",
        rating,
        notes,
      },
    });

    res.status(201).json({
      status: "success",
      data: watchlistItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const removeFromWatchlist = async (req, res) => {
  const watchlistItem = await prisma.watchlist.findUnique({
    where: { id: req.params.id },
  });
  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  //ensure only user can delete their own watchlist item
  if (watchlistItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not authorized to delete this item" });
  }

  await prisma.watchlist.delete({
    where: { id: req.params.id },
  });
  res
    .status(200)
    .json({ status: "success", message: "Watchlist item removed" });
};

const updateWatchlistItem = async (req, res) => {
  const { status, rating, notes } = req.body;

  const watchlistItem = await prisma.watchlist.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not authorized to update this item" });
  }

  const updatedWatchlistItem = await prisma.watchlist.update({
    where: { id: req.params.id },
    data: {
      status,
      rating,
      notes,
    },
  });

  res.status(200).json({
    status: "success",
    data: updatedWatchlistItem,
  });
};

export { addToWatchlist, removeFromWatchlist, updateWatchlistItem };
