(() => {
  const databaseName = "island-trail-summit-memories";
  const databaseVersion = 1;
  let databasePromise;

  function openDatabase() {
    if (typeof indexedDB === "undefined") {
      return Promise.reject(new Error("此瀏覽器不支援 IndexedDB，照片無法安全地保存在本機。"));
    }
    if (databasePromise) return databasePromise;

    databasePromise = new Promise((resolve, reject) => {
      let request;
      try {
        request = indexedDB.open(databaseName, databaseVersion);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("memories")) {
          const store = database.createObjectStore("memories", { keyPath: "id" });
          store.createIndex("mountainId", "mountainId", { unique: false });
          store.createIndex("isStamped", "isStamped", { unique: false });
        }
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => {
          database.close();
          databasePromise = null;
        };
        resolve(database);
      };
      request.onerror = () => reject(request.error || new Error("無法開啟本機照片資料庫。"));
      request.onblocked = () => reject(new Error("本機照片資料庫正被其他分頁使用，請關閉重複分頁後重試。"));
    }).catch(error => {
      databasePromise = null;
      throw error;
    });
    return databasePromise;
  }

  async function runTransaction(mode, action) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      let transaction;
      let request;
      try {
        transaction = database.transaction("memories", mode);
        request = action(transaction.objectStore("memories"));
      } catch (error) {
        reject(error);
        return;
      }
      transaction.oncomplete = () => resolve(request ? request.result : undefined);
      transaction.onerror = () => reject(transaction.error || new Error("本機照片資料庫交易失敗。"));
      transaction.onabort = () => reject(transaction.error || new Error("本機照片資料庫交易已中止。"));
    });
  }

  window.SummitPassportStorage = Object.freeze({
    getAll() {
      return runTransaction("readonly", store => store.getAll());
    },
    put(record) {
      return runTransaction("readwrite", store => store.put(record));
    },
    delete(id) {
      return runTransaction("readwrite", store => store.delete(id));
    },
    clear() {
      return runTransaction("readwrite", store => store.clear());
    }
  });
})();
