

const deleteManyByIDs = async (Module,arrayofids) => {
  if (arrayofids.length === 0 || !Array.isArray(arrayofids)) {
    throw new Error("Array Not found");
  }

  return Module.deleteMany({
    _id: { $in: arrayofids },
  });
};

module.exports = deleteManyByIDs;
