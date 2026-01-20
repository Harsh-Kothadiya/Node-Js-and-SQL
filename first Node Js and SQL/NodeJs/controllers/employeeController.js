const { sql, poolPromise } = require("../db");

// GET employee (by id or all)
exports.getEmployees = async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request()
      .input("empId", sql.Int, req.params.id ?? null)
      .execute("SP_Employee_Get");

    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// INSERT employee
exports.insertEmployee = async (req, res) => {
  try {
    const { empFname, empLname, empDob, empDepartment } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("empFname", sql.VarChar, empFname)
      .input("empLname", sql.VarChar, empLname)
      .input("empDob", sql.Date, empDob)
      .input("empDepartment", sql.VarChar, empDepartment)
      .execute("SP_Employee_Insert");

    res.send("Employee Inserted");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE employee (ISNULL logic in SP)
exports.updateEmployee = async (req, res) => {
  try {

      if (!req.body.empId) {
      return res.status(400).json({ message: "empId is required" });
    }

    const pool = await poolPromise;

    await pool.request()
      .input("empId", sql.Int, req.body.empId)
      .input("empFname", sql.VarChar, req.body.empFname || null)
      .input("empLname", sql.VarChar, req.body.empLname || null)
      .input("empDob", sql.Date, req.body.empDob || null)
      .input("empDepartment", sql.VarChar, req.body.empDepartment || null)
      .execute("SP_Employee_Update");

    res.send("Employee Updated");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE employee
exports.deleteEmployee = async (req, res) => {
  try {
    const pool = await poolPromise;

    await pool.request()
      .input("empId", sql.Int, req.params.id)
      .execute("SP_Employee_Delete");

    res.send("Employee Deleted");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
