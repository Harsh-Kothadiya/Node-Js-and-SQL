--create database
CREATE DATABASE SQL_AND_NODEJS;

--use database
USE SQL_AND_NODEJS;

--create table
CREATE TABLE Employee (
    empId INT IDENTITY(1,1) PRIMARY KEY,
    empFname VARCHAR(50),
    empLname VARCHAR(50),
    empDob DATE,
    empDepartment VARCHAR(50)
);

--get data from Employee table
SELECT * FROM Employee;

--Insert data sp create
CREATE PROCEDURE SP_Employee_Insert
	@empFname VARCHAR(50),
    @empLname VARCHAR(50),
    @empDob DATE,
    @empDepartment VARCHAR(50)
AS
BEGIN

	SET NOCOUNT ON;
    
	INSERT INTO Employee (empFname, empLname, empDob, empDepartment)
    VALUES (@empFname, @empLname, @empDob, @empDepartment);
	
END
--GO;

--call insert data sp
EXEC SP_Employee_Insert 'first-name-1','last-name-1','2025-12-26','IT';
EXEC SP_Employee_Insert 'first-name-2','last-name-2','2022-10-25','HR'

--get data from Employee table
SELECT * FROM Employee;


--Get data sp create
CREATE PROCEDURE SP_Employee_Get
	@empId INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    SELECT *
    FROM Employee
    WHERE (@empId IS NULL OR empId = @empId);
END
--GO;

--call get data sp
EXEC SP_Employee_Get
EXEC SP_Employee_Get 1


--update data sp create
CREATE PROCEDURE SP_Employee_Update
    @empId INT,
    @empFname VARCHAR(50) = NULL,
    @empLname VARCHAR(50) = NULL,
    @empDob DATE = NULL,
    @empDepartment VARCHAR(50) = NULL
AS
BEGIN

	SET NOCOUNT ON;
	
    UPDATE Employee
    SET
        empFname = ISNULL(@empFname, empFname),
        empLname = ISNULL(@empLname, empLname),
        empDob = ISNULL(@empDob, empDob),
        empDepartment = ISNULL(@empDepartment, empDepartment)
    WHERE empId = @empId;
END
--GO; 

--call update data sp
EXEC SP_Employee_Update 
1,
'new first name 1'


--now verify update data
SELECT * FROM Employee;


--delete data sp create
CREATE PROCEDURE SP_Employee_Delete
	@empId INT
AS
BEGIN
	
	SET NOCOUNT ON;
    DELETE FROM Employee WHERE empId = @empId;
END
--GO;

--call delete data sp
EXEC SP_Employee_Delete 2;

--now verify delete data
SELECT * FROM Employee;